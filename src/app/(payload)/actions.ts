'use server'
import { handleServerFunctions } from '@payloadcms/next/layouts'

export const serverFunction: typeof handleServerFunctions = async (args) => {
  return handleServerFunctions(args)
}
