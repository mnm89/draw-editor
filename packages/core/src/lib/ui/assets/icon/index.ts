import { TLUiIconType } from '../../icon-types'
import spriteUrl from './merged.svg'



const getSpriteSrc = () => {
    // @ts-expect-error - spriteUrl is a local assets import
	return  typeof spriteUrl === 'object' && spriteUrl && 'src' in spriteUrl ? spriteUrl.src : spriteUrl
}


export const getIconUrl = (icon: TLUiIconType) => {
	return `${getSpriteSrc()}#${icon}`
}