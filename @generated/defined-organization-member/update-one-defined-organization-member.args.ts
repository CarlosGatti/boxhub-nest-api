import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationMemberUpdateInput } from './defined-organization-member-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationMemberWhereUniqueInput } from './defined-organization-member-where-unique.input';

@ArgsType()
export class UpdateOneDefinedOrganizationMemberArgs {

    @Field(() => DefinedOrganizationMemberUpdateInput, {nullable:false})
    @Type(() => DefinedOrganizationMemberUpdateInput)
    data!: DefinedOrganizationMemberUpdateInput;

    @Field(() => DefinedOrganizationMemberWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationMemberWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationMemberWhereUniqueInput, 'id' | 'organizationId_userId'>;
}
