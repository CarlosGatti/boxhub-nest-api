import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationMemberCreateWithoutUserInput } from './defined-organization-member-create-without-user.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationMemberCreateOrConnectWithoutUserInput } from './defined-organization-member-create-or-connect-without-user.input';
import { DefinedOrganizationMemberCreateManyUserInputEnvelope } from './defined-organization-member-create-many-user-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationMemberWhereUniqueInput } from './defined-organization-member-where-unique.input';

@InputType()
export class DefinedOrganizationMemberUncheckedCreateNestedManyWithoutUserInput {

    @Field(() => [DefinedOrganizationMemberCreateWithoutUserInput], {nullable:true})
    @Type(() => DefinedOrganizationMemberCreateWithoutUserInput)
    create?: Array<DefinedOrganizationMemberCreateWithoutUserInput>;

    @Field(() => [DefinedOrganizationMemberCreateOrConnectWithoutUserInput], {nullable:true})
    @Type(() => DefinedOrganizationMemberCreateOrConnectWithoutUserInput)
    connectOrCreate?: Array<DefinedOrganizationMemberCreateOrConnectWithoutUserInput>;

    @Field(() => DefinedOrganizationMemberCreateManyUserInputEnvelope, {nullable:true})
    @Type(() => DefinedOrganizationMemberCreateManyUserInputEnvelope)
    createMany?: DefinedOrganizationMemberCreateManyUserInputEnvelope;

    @Field(() => [DefinedOrganizationMemberWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationMemberWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<DefinedOrganizationMemberWhereUniqueInput, 'id' | 'organizationId_userId'>>;
}
