import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationMemberWhereUniqueInput } from './defined-organization-member-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationMemberUpdateWithoutUserInput } from './defined-organization-member-update-without-user.input';
import { DefinedOrganizationMemberCreateWithoutUserInput } from './defined-organization-member-create-without-user.input';

@InputType()
export class DefinedOrganizationMemberUpsertWithWhereUniqueWithoutUserInput {

    @Field(() => DefinedOrganizationMemberWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationMemberWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationMemberWhereUniqueInput, 'id' | 'organizationId_userId'>;

    @Field(() => DefinedOrganizationMemberUpdateWithoutUserInput, {nullable:false})
    @Type(() => DefinedOrganizationMemberUpdateWithoutUserInput)
    update!: DefinedOrganizationMemberUpdateWithoutUserInput;

    @Field(() => DefinedOrganizationMemberCreateWithoutUserInput, {nullable:false})
    @Type(() => DefinedOrganizationMemberCreateWithoutUserInput)
    create!: DefinedOrganizationMemberCreateWithoutUserInput;
}
