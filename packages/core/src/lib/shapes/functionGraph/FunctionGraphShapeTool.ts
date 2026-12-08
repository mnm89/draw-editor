import { BaseBoxShapeTool } from '@draw-editor/editor'

/** @public */
export class FunctionGraphShapeTool extends BaseBoxShapeTool {
	static override id = 'function-graph'
	static override initial = 'idle'
	override shapeType = 'function-graph' as const
}
