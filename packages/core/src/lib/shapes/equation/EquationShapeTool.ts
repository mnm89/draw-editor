import { BaseBoxShapeTool } from '@draw-editor/editor'

/** @public */
export class EquationShapeTool extends BaseBoxShapeTool {
	static override id = 'equation'
	static override initial = 'idle'
	override shapeType = 'equation' as const

	override onCreate() {
		// Start editing immediately so a dropped equation can be typed into.
	}
}
