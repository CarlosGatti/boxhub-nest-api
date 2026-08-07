import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationMemberWhereUniqueInput } from './defined-organization-member-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationMemberUpdateWithoutOrganizationInput } from './defined-organization-member-update-without-organization.input';
import { DefinedOrganizationMemberCreateWithoutOrganizationInput } from './defined-organization-member-create-without-organization.input';

@InputType()
export class DefinedOrganizationMemberUpsertWithWhereUniqueWithoutOrganizationInput {

    @Field(() => DefinedOrganizationMemberWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationMemberWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationMemberWhereUniqueInput, 'id' | 'organizationId_userId'>;

    @Field(() => DefinedOrganizationMemberUpdateWithoutOrganizationInput, {nullable:false})
    @Type(() => DefinedOrganizationMemberUpdateWithoutOrganizationInput)
    update!: DefinedOrganizationMemberUpdateWithoutOrganizationInput;

    @Field(() => DefinedOrganizationMemberCreateWithoutOrganizationInput, {nullable:false})
    @Type(() => DefinedOrganizationMemberCreateWithoutOrganizationInput)
    create!: DefinedOrganizationMemberCreateWithoutOrganizationInput;
}
