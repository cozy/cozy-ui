import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import React, { useState } from 'react'

import MemberAutocomplete from '.'
import DemoProvider from '../providers/DemoProvider'

const getMembersFromText = text =>
  (text.match(/[^\s,;]+@[^\s,;]+/g) || []).map(email => ({
    id: email,
    name: email
  }))

describe('MemberAutocomplete', () => {
  const setup = () => {
    const onChange = jest.fn()
    render(
      <DemoProvider>
        <MemberAutocomplete
          value={[]}
          getMembersFromText={getMembersFromText}
          placeholder="Add people"
          onChange={onChange}
        />
      </DemoProvider>
    )
    return { onChange, input: screen.getByPlaceholderText('Add people') }
  }

  it('adds a member per pasted email', () => {
    const { onChange, input } = setup()

    fireEvent.paste(input, {
      clipboardData: { getData: () => 'alice@cozy.cc, bob@cozy.cc' }
    })

    expect(onChange).toHaveBeenCalledWith([
      { id: 'alice@cozy.cc', name: 'alice@cozy.cc' },
      { id: 'bob@cozy.cc', name: 'bob@cozy.cc' }
    ])
  })

  it('adds the typed email on Space', () => {
    const { onChange, input } = setup()

    fireEvent.change(input, { target: { value: 'alice@cozy.cc' } })
    fireEvent.keyDown(input, { key: ' ' })

    expect(onChange).toHaveBeenCalledWith([
      { id: 'alice@cozy.cc', name: 'alice@cozy.cc' }
    ])
  })

  it('adds the typed email when leaving the field', () => {
    const { onChange, input } = setup()

    fireEvent.change(input, { target: { value: 'alice@cozy.cc' } })
    fireEvent.blur(input)

    expect(onChange).toHaveBeenCalledWith([
      { id: 'alice@cozy.cc', name: 'alice@cozy.cc' }
    ])
  })

  it('keeps the typed text when the picked members come in a new array', () => {
    const alice = { id: 'alice', name: 'Alice' }
    const renderField = value => (
      <DemoProvider>
        <MemberAutocomplete
          value={value}
          placeholder="Add people"
          onChange={() => {}}
        />
      </DemoProvider>
    )
    const { rerender } = render(renderField([alice]))
    const input = screen.getByRole('textbox')

    fireEvent.change(input, { target: { value: 'bo' } })
    rerender(renderField([alice]))

    expect(input.value).toBe('bo')
  })

  it('enables Send only for a typed text that gives members', () => {
    const getMembersWithDomain = text =>
      (text.match(/\S+@\S+\.\S+/g) || []).map(email => ({ id: email }))
    render(
      <DemoProvider>
        <MemberAutocomplete
          value={[]}
          getMembersFromText={getMembersWithDomain}
          placeholder="Add people"
          onChange={() => {}}
          onSubmit={() => {}}
        />
      </DemoProvider>
    )
    const input = screen.getByPlaceholderText('Add people')
    const send = screen.getByRole('button', { name: 'Send' })

    fireEvent.change(input, { target: { value: 'bob@example' } })
    expect(send).toBeDisabled()

    fireEvent.change(input, { target: { value: 'bob@example.com' } })
    expect(send).toBeEnabled()
  })

  describe('on mobile', () => {
    const initialWidth = window.innerWidth

    beforeEach(() => {
      window.innerWidth = 393
    })

    afterEach(() => {
      window.innerWidth = initialWidth
    })

    const setupMobile = () => {
      const onSubmit = jest.fn()
      const InviteField = () => {
        const [members, setMembers] = useState([{ id: 'alice', name: 'Alice' }])

        return (
          <MemberAutocomplete
            value={members}
            getMembersFromText={getMembersFromText}
            onChange={setMembers}
            onSubmit={() => onSubmit(members.map(member => member.id))}
          />
        )
      }
      render(
        <DemoProvider>
          <InviteField />
        </DemoProvider>
      )

      return {
        onSubmit,
        input: screen.getByRole('textbox'),
        send: screen.getByRole('button', { name: 'Send' })
      }
    }

    it('moves the focus to the send button once it is released', async () => {
      const user = userEvent.setup()
      const { input, send } = setupMobile()
      await user.click(input)

      await user.pointer({ keys: '[MouseLeft>]', target: send })
      expect(input).toHaveFocus()

      await user.pointer({ keys: '[/MouseLeft]', target: send })
      expect(send).toHaveFocus()
    })

    it('sends the typed email with the picked members', async () => {
      const user = userEvent.setup()
      const { onSubmit, input, send } = setupMobile()

      await user.type(input, 'bob@cozy.cc')
      await user.click(send)

      expect(onSubmit).toHaveBeenCalledTimes(1)
      expect(onSubmit).toHaveBeenCalledWith(['alice', 'bob@cozy.cc'])
    })
  })
})
