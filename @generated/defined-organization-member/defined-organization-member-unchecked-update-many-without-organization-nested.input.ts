import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationMemberCreateWithoutOrganizationInput } from './defined-organization-member-create-without-organization.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationMemberCreateOrConnectWithoutOrganizationInput } from './defined-organization-member-create-or-connect-without-organization.input';
import { DefinedOrganizationMemberUpsertWithWhereUniqueWithoutOrganizationInput } from './defined-organization-member-upsert-with-where-unique-without-organization.input';
import { DefinedOrganizationMemberCreateManyOrganizationInputEnvelope } from './defined-organization-member-create-many-organization-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationMemberWhereUniqueInput } from './defined-organization-member-where-unique.input';
import { DefinedOrganizationMemberUpdateWithWhereUniqueWithoutOrganizationInput } from './defined-organization-member-update-with-where-unique-without-organization.input';
import { DefinedOrganizationMemberUpdateManyWithWhereWithoutOrganizationInput } from './defined-organization-member-update-many-with-where-without-organization.input';
import { DefinedOrganizationMemberScalarWhereInput } from './defined-organization-member-scalar-where.input';

@InputType()
export class DefinedOrganizationMemberUncheckedUpdateManyWithoutOrganizationNestedInput {

    @Field(() => [DefinedOrganizationMemberCreateWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationMemberCreateWithoutOrganizationInput)
    create?: Array<DefinedOrganizationMemberCreateWithoutOrganizationInput>;

    @Field(() => [DefinedOrganizationMemberCreateOrConnectWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationMemberCreateOrConnectWithoutOrganizationInput)
    connectOrCreate?: Array<DefinedOrganizationMemberCreateOrConnectWithoutOrganizationInput>;

    @Field(() => [DefinedOrganizationMemberUpsertWithWhereUniqueWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationMemberUpsertWithWhereUniqueWithoutOrganizationInput)
    upsert?: Array<DefinedOrganizationMemberUpsertWithWhereUniqueWithoutOrganizationInput>;

    @Field(() => DefinedOrganizationMemberCreateManyOrganizationInputEnvelope, {nullable:true})
    @Type(() => DefinedOrganizationMemberCreateManyOrganizationInputEnvelope)
    createMany?: DefinedOrganizationMemberCreateManyOrganizationInputEnvelope;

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

    @Field(() => [DefinedOrganizationMemberUpdateWithWhereUniqueWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationMemberUpdateWithWhereUniqueWithoutOrganizationInput)
    update?: Array<DefinedOrganizationMemberUpdateWithWhereUniqueWithoutOrganizationInput>;

    @Field(() => [DefinedOrganizationMemberUpdateManyWithWhereWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationMemberUpdateManyWithWhereWithoutOrganizationInput)
    updateMany?: Array<DefinedOrganizationMemberUpdateManyWithWhereWithoutOrganizationInput>;

    @Field(() => [DefinedOrganizationMemberScalarWhereInput], {nullable:true})
    @Type(() => DefinedOrganizationMemberScalarWhereInput)
    deleteMany?: Array<DefinedOrganizationMemberScalarWhereInput>;
}
