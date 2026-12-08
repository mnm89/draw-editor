import { T } from '@draw-editor/validate'
import { createShapePropsMigrationIds, createShapePropsMigrationSequence } from '../records/TLShape'
import { type RecordProps } from '../recordsWithProps'
import { DefaultColorStyle, type TLDefaultColorStyle } from '../styles/TLColorStyle'
import { type TLBaseShape } from './TLBaseShape'

/** One plotted expression. */
export interface TLGraphExpression {
	expr: string
	color: TLDefaultColorStyle
}

/** Props for the function graph shape. */
export interface TLFunctionGraphShapeProps {
	w: number
	h: number
	expressions: TLGraphExpression[]
	xMin: number
	xMax: number
	yMin: number
	yMax: number
	samples: number
	showGrid: boolean
	showAxes: boolean
}

/** @public */
export type TLFunctionGraphShape = TLBaseShape<'function-graph', TLFunctionGraphShapeProps>

declare module '../records/TLShape' {
	interface TLGlobalShapePropsMap {
		'function-graph': TLFunctionGraphShapeProps
	}
}

/** @public */
export const functionGraphShapeProps: RecordProps<TLFunctionGraphShape> = {
	w: T.positiveNumber,
	h: T.positiveNumber,
	expressions: T.arrayOf(
		T.object<TLGraphExpression>({
			expr: T.string,
			color: DefaultColorStyle,
		})
	),
	xMin: T.number,
	xMax: T.number,
	yMin: T.number,
	yMax: T.number,
	samples: T.positiveNumber,
	showGrid: T.boolean,
	showAxes: T.boolean,
}

const Versions = createShapePropsMigrationIds('function-graph', {
	AddFunctionGraph: 1,
})

export { Versions as functionGraphShapeVersions }

/** @public */
export const functionGraphShapeMigrations = createShapePropsMigrationSequence({
	sequence: [
		{
			id: Versions.AddFunctionGraph,
			up: (props) => {
				props.w = 360
				props.h = 300
				props.expressions = [{ expr: 'x^2', color: 'blue' }]
				props.xMin = -5
				props.xMax = 5
				props.yMin = -5
				props.yMax = 5
				props.samples = 200
				props.showGrid = true
				props.showAxes = true
			},
			down: 'retired',
		},
	],
})
