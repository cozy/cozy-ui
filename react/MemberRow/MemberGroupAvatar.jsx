import { Icon, Peoples } from '@linagora/twake-icons'
import PropTypes from 'prop-types'
import React from 'react'

import Avatar, { colorToGradient } from '../Avatar'
import { COLORS, getContrastColor } from '../ColorList/helpers'
import { useTheme } from '../styles'

const DEFAULT_COLOR = COLORS[4]

const MemberGroupAvatar = ({ size, color = DEFAULT_COLOR, className }) => {
  const theme = useTheme()
  const background = getContrastColor(theme, color) ?? colorToGradient(color)

  return (
    <Avatar size={size} color={background} className={className}>
      <Icon icon={Peoples} />
    </Avatar>
  )
}

MemberGroupAvatar.propTypes = {
  size: PropTypes.string,
  color: PropTypes.string,
  className: PropTypes.string
}

export default MemberGroupAvatar
