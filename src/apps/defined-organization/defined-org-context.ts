import { User } from '@generated/user/user.model';
import { DefinedOrganizationService } from './defined-organization.service';

export type DefinedGqlContext = {
  req?: { headers?: Record<string, string | string[]> };
};

export async function resolveDefinedOrganizationId(
  organizationService: DefinedOrganizationService,
  user: User,
  organizationIdArg: number | undefined,
  context: DefinedGqlContext,
): Promise<number> {
  const organizationId = organizationService.resolveOrganizationId(
    organizationIdArg,
    context.req?.headers?.['x-defined-organization-id'],
  );
  await organizationService.assertMember(user.id, organizationId);
  return organizationId;
}
