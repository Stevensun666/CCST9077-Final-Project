import {
  BACKDROP_IDS,
  CHARACTER_IDS,
  ENDING_IDS,
  FLAG_KEYS,
  ITEM_IDS,
  TRANSITION_TYPES,
  type SceneNode,
  type StageDirective,
  type StoryDefinition,
  type ValidationReport,
} from '../types/story.ts';

const BACKDROP_SET = new Set<string>(BACKDROP_IDS);
const CHARACTER_SET = new Set<string>(CHARACTER_IDS);
const ITEM_SET = new Set<string>(ITEM_IDS);
const ENDING_SET = new Set<string>(ENDING_IDS);
const TRANSITION_SET = new Set<string>(TRANSITION_TYPES);
const FLAG_SET = new Set<string>(FLAG_KEYS);

function collectOutgoingNodeIds(node: SceneNode): string[] {
  const targets: string[] = [];

  for (const choice of node.choices) {
    targets.push(choice.targetNodeId);
    if (choice.conditionalRoutes) {
      for (const route of choice.conditionalRoutes) {
        targets.push(route.targetNodeId);
      }
    }
  }

  if (node.autoNext) {
    targets.push(node.autoNext.targetNodeId);
    if (node.autoNext.conditionalRoutes) {
      for (const route of node.autoNext.conditionalRoutes) {
        targets.push(route.targetNodeId);
      }
    }
  }

  if (node.minigame) {
    if (node.minigame.type === 'illusion-quiz') {
      targets.push(node.minigame.passTargetNodeId, node.minigame.failTargetNodeId);
    } else {
      targets.push(node.minigame.nextNodeId);
    }
  }

  return targets;
}

function validateStageDirective(
  directive: StageDirective | undefined,
  location: string,
  errors: string[],
): void {
  if (!directive) {
    return;
  }
  if (directive.left && !CHARACTER_SET.has(directive.left.character)) {
    errors.push(`${location}: invalid left stage character "${String(directive.left.character)}".`);
  }
  if (directive.right && !CHARACTER_SET.has(directive.right.character)) {
    errors.push(`${location}: invalid right stage character "${String(directive.right.character)}".`);
  }
  if (directive.backdrop !== undefined && !BACKDROP_SET.has(directive.backdrop)) {
    errors.push(`${location}: invalid stage backdrop "${String(directive.backdrop)}".`);
  }
}

/**
 * Validates structural integrity, references, quiz questions, ending metadata,
 * and BFS graph reachability for a `StoryDefinition`.
 */
export function validateStory(story: StoryDefinition): ValidationReport {
  const errors: string[] = [];
  const warnings: string[] = [];

  const nodes = story.nodes ?? {};
  const hasStartNode = Boolean(nodes[story.startNodeId]);
  if (!hasStartNode) {
    errors.push(`startNodeId "${story.startNodeId}" does not exist in story.nodes.`);
  }

  // Validate initialFlags
  for (const flagKey of FLAG_KEYS) {
    if (!(flagKey in story.initialFlags) || typeof story.initialFlags[flagKey] !== 'boolean') {
      errors.push(`initialFlags is missing boolean entry for "${flagKey}".`);
    }
  }

  // Validate items metadata
  for (const itemId of ITEM_IDS) {
    const meta = story.items?.[itemId];
    if (!meta) {
      errors.push(`items is missing metadata for "${itemId}".`);
    } else if (meta.id !== itemId) {
      errors.push(`items["${itemId}"].id "${meta.id}" does not match key "${itemId}".`);
    }
  }

  // Validate endings metadata
  for (const endingId of ENDING_IDS) {
    const meta = story.endingsMeta?.[endingId];
    if (!meta) {
      errors.push(`endingsMeta is missing metadata for "${endingId}".`);
    } else {
      if (meta.id !== endingId) {
        errors.push(`endingsMeta["${endingId}"].id "${meta.id}" does not match key "${endingId}".`);
      }
      if (!nodes[meta.nodeId]) {
        errors.push(
          `endingsMeta["${endingId}"].nodeId "${meta.nodeId}" does not exist in story.nodes.`,
        );
      }
    }
  }

  // Validate every node
  for (const [mapKey, node] of Object.entries(nodes)) {
    if (node.id !== mapKey) {
      errors.push(`Node key "${mapKey}" does not match node.id "${node.id}".`);
    }

    if (!BACKDROP_SET.has(node.backdrop)) {
      errors.push(`Node "${node.id}" has invalid backdrop "${String(node.backdrop)}".`);
    }

    if (node.transition !== undefined && !TRANSITION_SET.has(node.transition)) {
      errors.push(`Node "${node.id}" has invalid transition "${String(node.transition)}".`);
    }

    validateStageDirective(node.initialStage, `Node "${node.id}" initialStage`, errors);

    if (!Array.isArray(node.blocks) || node.blocks.length === 0) {
      errors.push(`Node "${node.id}" must have at least one block.`);
    } else {
      node.blocks.forEach((block, idx) => {
        if (block.type === 'dialogue' && !CHARACTER_SET.has(block.speaker)) {
          errors.push(
            `Node "${node.id}" block[${idx}] has invalid speaker "${String(block.speaker)}".`,
          );
        }
        if (block.type === 'system' && block.itemAcquired !== undefined) {
          if (!ITEM_SET.has(block.itemAcquired)) {
            errors.push(
              `Node "${node.id}" block[${idx}] has invalid itemAcquired "${String(block.itemAcquired)}".`,
            );
          }
        }
        validateStageDirective(block.stage, `Node "${node.id}" block[${idx}].stage`, errors);
      });
    }

    if (node.scienceNoteId !== undefined && !story.scienceNotes?.[node.scienceNoteId]) {
      errors.push(
        `Node "${node.id}" references unknown scienceNoteId "${node.scienceNoteId}".`,
      );
    }

    // Validate choice targets & flags
    for (const choice of node.choices) {
      if (!nodes[choice.targetNodeId]) {
        errors.push(
          `Node "${node.id}" choice "${choice.id}" targets missing node "${choice.targetNodeId}".`,
        );
      }
      if (choice.conditionalRoutes) {
        choice.conditionalRoutes.forEach((route, routeIdx) => {
          if (!nodes[route.targetNodeId]) {
            errors.push(
              `Node "${node.id}" choice "${choice.id}" conditionalRoutes[${routeIdx}] targets missing node "${route.targetNodeId}".`,
            );
          }
          for (const cond of route.conditions) {
            if (!FLAG_SET.has(cond.flag)) {
              errors.push(
                `Node "${node.id}" choice "${choice.id}" conditionalRoutes[${routeIdx}] uses unknown flag "${String(cond.flag)}".`,
              );
            }
          }
        });
      }
      if (choice.conditions) {
        for (const cond of choice.conditions) {
          if (!FLAG_SET.has(cond.flag)) {
            errors.push(
              `Node "${node.id}" choice "${choice.id}" condition uses unknown flag "${String(cond.flag)}".`,
            );
          }
        }
      }
      if (choice.effects) {
        for (const effect of choice.effects) {
          if (!FLAG_SET.has(effect.flag)) {
            errors.push(
              `Node "${node.id}" choice "${choice.id}" effect uses unknown flag "${String(effect.flag)}".`,
            );
          }
        }
      }
    }

    // Validate autoNext targets
    if (node.autoNext) {
      if (!nodes[node.autoNext.targetNodeId]) {
        errors.push(
          `Node "${node.id}" autoNext targets missing node "${node.autoNext.targetNodeId}".`,
        );
      }
      if (node.autoNext.conditionalRoutes) {
        node.autoNext.conditionalRoutes.forEach((route, routeIdx) => {
          if (!nodes[route.targetNodeId]) {
            errors.push(
              `Node "${node.id}" autoNext.conditionalRoutes[${routeIdx}] targets missing node "${route.targetNodeId}".`,
            );
          }
        });
      }
    }

    // Validate minigame targets
    if (node.minigame) {
      if (node.minigame.type === 'illusion-quiz') {
        if (!nodes[node.minigame.passTargetNodeId]) {
          errors.push(
            `Node "${node.id}" minigame passTargetNodeId "${node.minigame.passTargetNodeId}" does not exist.`,
          );
        }
        if (!nodes[node.minigame.failTargetNodeId]) {
          errors.push(
            `Node "${node.id}" minigame failTargetNodeId "${node.minigame.failTargetNodeId}" does not exist.`,
          );
        }
        for (const flag of node.minigame.reductionFlags) {
          if (!FLAG_SET.has(flag)) {
            errors.push(
              `Node "${node.id}" minigame reductionFlag "${String(flag)}" is not a valid FlagKey.`,
            );
          }
        }
      } else {
        if (!nodes[node.minigame.nextNodeId]) {
          errors.push(
            `Node "${node.id}" minigame nextNodeId "${node.minigame.nextNodeId}" does not exist.`,
          );
        }
      }
    }

    // Ending vs non-ending structural rules
    if (node.type === 'ending') {
      if (node.choices.length > 0) {
        errors.push(`Ending node "${node.id}" must have choices.length === 0.`);
      }
      if (!node.endingId || !ENDING_SET.has(node.endingId)) {
        errors.push(`Ending node "${node.id}" must specify a valid endingId.`);
      } else {
        const meta = story.endingsMeta?.[node.endingId];
        if (!meta || meta.nodeId !== node.id) {
          errors.push(
            `Ending node "${node.id}" endingId "${node.endingId}" does not match endingsMeta["${node.endingId}"].nodeId.`,
          );
        }
      }
    } else {
      const hasOutgoing =
        node.choices.length > 0 || Boolean(node.autoNext) || Boolean(node.minigame);
      if (!hasOutgoing) {
        errors.push(
          `Non-ending node "${node.id}" is a dead-end (needs choices, autoNext, or minigame).`,
        );
      }
    }
  }

  // Validate quizQuestions
  const questions = story.quizQuestions ?? [];
  if (questions.length < 5) {
    errors.push(`quizQuestions must contain at least 5 questions (found ${questions.length}).`);
  }
  questions.forEach((question, idx) => {
    if (!Array.isArray(question.options) || question.options.length < 2) {
      errors.push(`quizQuestions[${idx}] ("${question.id}") must have at least 2 options.`);
    } else if (
      typeof question.correctIndex !== 'number' ||
      !Number.isInteger(question.correctIndex) ||
      question.correctIndex < 0 ||
      question.correctIndex >= question.options.length
    ) {
      errors.push(
        `quizQuestions[${idx}] ("${question.id}") has out-of-range correctIndex ${String(question.correctIndex)}.`,
      );
    }
  });

  // BFS reachability from startNodeId
  const reachable = new Set<string>();
  if (hasStartNode) {
    const queue: string[] = [story.startNodeId];
    reachable.add(story.startNodeId);

    while (queue.length > 0) {
      const currentId = queue.shift();
      if (!currentId) {
        continue;
      }
      const currentNode = nodes[currentId];
      if (!currentNode) {
        continue;
      }
      for (const targetId of collectOutgoingNodeIds(currentNode)) {
        if (nodes[targetId] && !reachable.has(targetId)) {
          reachable.add(targetId);
          queue.push(targetId);
        }
      }
    }

    for (const [nodeId, node] of Object.entries(nodes)) {
      if (!reachable.has(nodeId) && node.type !== 'ending') {
        warnings.push(`Node "${nodeId}" is unreachable from startNodeId "${story.startNodeId}".`);
      }
    }

    const reportedUnreachableEndings = new Set<string>();
    for (const endingId of ENDING_IDS) {
      const endingNodeId = story.endingsMeta?.[endingId]?.nodeId;
      if (endingNodeId && nodes[endingNodeId] && !reachable.has(endingNodeId)) {
        reportedUnreachableEndings.add(endingNodeId);
        errors.push(
          `Ending "${endingId}" (node "${endingNodeId}") is unreachable from startNodeId "${story.startNodeId}".`,
        );
      }
    }
    for (const [nodeId, node] of Object.entries(nodes)) {
      if (node.type === 'ending' && !reachable.has(nodeId) && !reportedUnreachableEndings.has(nodeId)) {
        errors.push(
          `Ending node "${nodeId}" is unreachable from startNodeId "${story.startNodeId}".`,
        );
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  };
}
