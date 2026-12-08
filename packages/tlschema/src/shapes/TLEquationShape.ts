import { T } from '@draw-editor/validate'
import { createShapePropsMigrationIds, createShapePropsMigrationSequence } from '../records/TLShape'
import { type RecordProps } from '../recordsWithProps'
import { DefaultColorStyle, type TLDefaultColorStyle } from '../styles/TLColorStyle'
import { DefaultSizeStyle, type TLDefaultSizeStyle } from '../styles/TLSizeStyle'
import { type TLBaseShape } from './TLBaseShape'

/** Props for the LaTeX equation shape. */
export interface TLEquationShapeProps {
	w: number
	h: number
	latex: string
	color: TLDefaultColorStyle
	size: TLDefaultSizeStyle
	align: 'start' | 'middle' | 'end'
}

/** @public */
export type TLEquationShape = TLBaseShape<'equation', TLEquationShapeProps>

declare module '../records/TLShape' {
	interface TLGlobalShapePropsMap {
		equation: TLEquationShapeProps
	}
}

/** @public */
export const equationShapeProps: RecordProps<TLEquationShape> = {
	w: T.positiveNumber,
	h: T.positiveNumber,
	latex: T.string,
	color: DefaultColorStyle,
	size: DefaultSizeStyle,
	align: T.literalEnum('start', 'middle', 'end'),
}

const Versions = createShapePropsMigrationIds('equation', {
	AddEquation: 1,
})

export { Versions as equationShapeVersions }

/** @public */
export const equationShapeMigrations = createShapePropsMigrationSequence({
	sequence: [
		{
			id: Versions.AddEquation,
			up: (props) => {
				props.w = 240
				props.h = 120
				props.latex = ''
				props.color = 'black'
				props.size = 'm'
				props.align = 'middle'
			},
			down: 'retired',
		},
	],
})
