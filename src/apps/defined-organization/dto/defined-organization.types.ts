import { Field, InputType, Int, ObjectType } from '@nestjs/graphql';
import { DefinedOrganizationRole } from '@generated/prisma/defined-organization-role.enum';

export { DefinedOrganizationRole };

@ObjectType()
export class DefinedOrganizationType {
  @Field(() => Int)
  id: number;

  @Field()
  name: string;

  @Field()
  slug: string;

  @Field(() => String, { nullable: true })
  legalName?: string | null;

  @Field(() => String, { nullable: true })
  website?: string | null;

  @Field()
  active: boolean;

  @Field(() => DefinedOrganizationRole)
  myRole: DefinedOrganizationRole;
}

@InputType()
export class CreateDefinedOrganizationInput {
  @Field()
  name: string;

  @Field()
  slug: string;

  @Field(() => String, { nullable: true })
  legalName?: string;

  @Field(() => String, { nullable: true })
  website?: string;
}

@InputType()
export class AddDefinedOrganizationMemberInput {
  @Field(() => Int)
  organizationId: number;

  @Field(() => Int)
  userId: number;

  @Field(() => DefinedOrganizationRole, { defaultValue: DefinedOrganizationRole.MEMBER })
  role?: DefinedOrganizationRole;
}
