import cx from 'classnames'
import React from 'react'
import { useI18n, useExtendI18n } from 'twake-i18n'

import { locales } from './locales'
import EmptyMembersIllustration from '../Icons/EmptyMembersIllustration'
import Typography from '../Typography'
import useBreakpoints from '../providers/Breakpoints'
import { alpha, makeStyles } from '../styles'

const useStyles = makeStyles(theme => ({
  root: {
    backgroundColor: alpha(
      theme.palette.secondary.main,
      theme.palette.action.hoverOpacity
    )
  },
  mobileRoot: {
    paddingTop: '4.5rem',
    paddingBottom: '4.5rem'
  }
}))

const EmptyMembers = () => {
  useExtendI18n(locales)
  const { t } = useI18n()
  const { isMobile } = useBreakpoints()
  const classes = useStyles()

  return (
    <div
      className={cx(
        'u-flex u-flex-column u-flex-items-center u-ph-1 u-bdrs-6',
        isMobile ? cx('u-mh-1', classes.mobileRoot) : 'u-mh-2 u-pv-2',
        classes.root
      )}
    >
      <EmptyMembersIllustration width={59} height={37} />
      <Typography variant="body2" align="center" className="u-mt-half">
        {t('MemberList.empty.title')}
      </Typography>
      <Typography variant="caption" color="textSecondary" align="center">
        {t('MemberList.empty.subtitle')}
      </Typography>
    </div>
  )
}

export default EmptyMembers
