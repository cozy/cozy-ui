import merge from 'lodash/merge'

import { makeLightOverrides } from './makeLightOverrides'
import { alpha } from '../../styles'

export const makeContrastOverrides = theme =>
  merge(makeLightOverrides(theme), {
    MuiChip: {
      root: {
        '&.customColor': {
          '&-primary': {
            '& $icon': {
              color: theme.palette.primary.main,
              fill: theme.palette.primary.main
            },
            '& $deleteIcon': {
              color: theme.palette.primary.main,
              fill: theme.palette.primary.main
            }
          }
        }
      }
    },
    MuiSwitch: {
      switchBase: {
        '&:not($checked):not($disabled)': {
          color: theme.palette.border.main
        },
        '&:not($disabled) .cozySwitchThumb, &:not($disabled) $thumb': {
          boxSizing: 'border-box',
          border: '1px solid currentColor'
        },
        // Transparent on a checked track: its fill shows through
        '&:not($disabled) + $track': {
          boxSizing: 'border-box',
          border: '1px solid transparent'
        },
        '&:not($checked):not($disabled) + $track': {
          borderColor: theme.palette.border.main,
          backgroundColor: alpha(
            theme.palette.text.primary,
            theme.palette.action.focusOpacity
          )
        }
      }
    },
    MuiTableCell: {
      // Material UI derives the table rules from divider, lightened to near
      // white: high contrast draws them in the divider colour itself
      root: {
        borderBottom: `1px solid ${theme.palette.divider}`
      }
    }
  })
