// @ts-check

import '@hexlet/tic-tac-toe/public/style.css'

import { test, expect } from 'vitest'

import { screen } from '@testing-library/dom'

import userEvent from '@testing-library/user-event'

import { TicTacToe } from '@hexlet/tic-tac-toe'

test('main', async () => {
  const user = userEvent.setup()

  const game = new TicTacToe(document.body)
  game.start()

  // screen.debug()

  const input1 = screen.getByLabelText('Player 1')
  const input2 = screen.getByLabelText('Player 2')

  await user.type(input1, 'user 1')
  await user.type(input2, 'user 2')

  // screen.debug()

  const submitButton = screen.getByText('Start Game')
  await user.click(submitButton)

  // screen.debug()

  expect(document.body).toHaveTextContent('user 1, you are up!')
})
