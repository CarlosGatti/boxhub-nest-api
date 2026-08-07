import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationMemberCreateWithoutUserInput } from './defined-organization-member-create-without-user.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationMemberCreateOrConnectWithoutUserInput } from './defined-organization-member-create-or-connect-without-user.input';
import { DefinedOrganizationMemberUpsertWithWhereUniqueWithoutUserInput } from './defined-organization-member-upsert-with-where-unique-without-user.input';
import { DefinedOrganizationMemberCreateManyUserInputEnvelope } from './defined-organization-member-create-many-user-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationMemberWhereUniqueInput } from './defined-organization-member-where-unique.input';
import { DefinedOrganizationMemberUpdateWithWhereUniqueWithoutUserInput } from './defined-organization-member-update-with-where-unique-without-user.input';
import { DefinedOrganizationMemberUpdateManyWithWhereWithoutUserInput } from './defined-organization-member-update-many-with-where-without-user.input';
import { DefinedOrganizationMemberScalarWhereInput } from './defined-organization-member-scalar-where.input';

@InputType()
export class DefinedOrganizationMemberUncheckedUpdateManyWithoutUserNestedInput {

    @Field(() => [DefinedOrganizationMemberCreateWithoutUserInput], {nullable:true})
    @Type(() => DefinedOrganizationMemberCreateWithoutUserInput)
    create?: Array<DefinedOrganizationMemberCreateWithoutUserInput>;

    @Field(() => [DefinedOrganizationMemberCreateOrConnectWithoutUserInput], {nullable:true})
    @Type(() => DefinedOrganizationMemberCreateOrConnectWithoutUserInput)
    connectOrCreate?: Array<DefinedOrganizationMemberCreateOrConnectWithoutUserInput>;

    @Field(() => [DefinedOrganizationMemberUpsertWithWhereUniqueWithoutUserInput], {nullable:true})
    @Type(() => DefinedOrganizationMemberUpsertWithWhereUniqueWithoutUserInput)
    upsert?: Array<DefinedOrganizationMemberUpsertWithWhereUniqueWithoutUserInput>;

    @Field(() => DefinedOrganizationMemberCreateManyUserInputEnvelope, {nullable:true})
    @Type(() => DefinedOrganizationMemberCreateManyUserInputEnvelope)
    createMany?: DefinedOrganizationMemberCreateManyUserInputEnvelope;

    @Field(() => [DefinedOrganizationMemberWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationMemberWhereUniqueInput)
    set?: Array<Prisma.AtLeast<DefinedOrganizationMemberWhereUniqueInput, 'id' | 'organizationId_userId'>>;

    @Field(() => [DefinedOrganizationMemberWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationMemberWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<DefinedOrganizationMemberWhereUniqueInput, 'id' | 'organizationId_userId'>>;

    @Field(() => [DefinedOrganizationMemberWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationMemberWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<DefinedOrganizationMemberWhereUniqueInput, 'id' | 'organizationId_userId'>>;

    @Field(() => [DefinedOrganizationMemberWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationMemberWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<DefinedOrganizationMemberWhereUniqueInput, 'id' | 'organizationId_userId'>>;

    @Field(() => [DefinedOrganizationMemberUpdateWithWhereUniqueWithoutUserInput], {nullable:true})
    @Type(() => DefinedOrganizationMemberUpdateWithWhereUniqueWithoutUserInput)
    update?: Array<DefinedOrganizationMemberUpdateWithWhereUniqueWithoutUserInput>;

    @Field(() => [DefinedOrganizationMemberUpdateManyWithWhereWithoutUserInput], {nullable:true})
    @Type(() => DefinedOrganizationMemberUpdateManyWithWhereWithoutUserInput)
    updateMany?: Array<DefinedOrganizationMemberUpdateManyWithWhereWithoutUserInput>;

    @Field(() => [DefinedOrganizationMemberScalarWhereInput], {nullable:true})
    @Type(() => DefinedOrganizationMemberScalarWhereInput)
    deleteMany?: Array<DefinedOrganizationMemberScalarWhereInput>;
}
