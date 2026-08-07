import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationMemberWhereUniqueInput } from './defined-organization-member-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationMemberCreateInput } from './defined-organization-member-create.input';
import { DefinedOrganizationMemberUpdateInput } from './defined-organization-member-update.input';

@ArgsType()
export class UpsertOneDefinedOrganizationMemberArgs {

    @Field(() => DefinedOrganizationMemberWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationMemberWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationMemberWhereUniqueInput, 'id' | 'organizationId_userId'>;

    @Field(() => DefinedOrganizationMemberCreateInput, {nullable:false})
    @Type(() => DefinedOrganizationMemberCreateInput)
    create!: DefinedOrganizationMemberCreateInput;

    @Field(() => DefinedOrganizationMemberUpdateInput, {nullable:false})
    @Type(() => DefinedOrganizationMemberUpdateInput)
    update!: DefinedOrganizationMemberUpdateInput;
}
