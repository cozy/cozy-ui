import { act, fireEvent, render, screen } from '@testing-library/react'
import React from 'react'

import LoadMore from '.'

describe('LoadMore', () => {
  afterEach(() => {
    delete window.IntersectionObserver
  })

  it('loads more when it scrolls into view', async () => {
    let checkEntries
    window.IntersectionObserver = jest.fn(callback => {
      checkEntries = callback
      return { observe: jest.fn(), unobserve: jest.fn(), disconnect: jest.fn() }
    })
    const fetchMore = jest.fn()
    render(<LoadMore label="Load more" fetchMore={fetchMore} />)

    await act(async () => checkEntries([{ isIntersecting: true }]))

    expect(fetchMore).toHaveBeenCalledTimes(1)
  })

  it('loads more with its button where IntersectionObserver is missing', async () => {
    const fetchMore = jest.fn()
    render(<LoadMore label="Load more" fetchMore={fetchMore} />)

    await act(async () =>
      fireEvent.click(screen.getByRole('button', { name: 'Load more' }))
    )

    expect(fetchMore).toHaveBeenCalledTimes(1)
  })
})
