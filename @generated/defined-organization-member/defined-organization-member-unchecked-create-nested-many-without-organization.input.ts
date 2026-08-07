import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationMemberCreateWithoutOrganizationInput } from './defined-organization-member-create-without-organization.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationMemberCreateOrConnectWithoutOrganizationInput } from './defined-organization-member-create-or-connect-without-organization.input';
import { DefinedOrganizationMemberCreateManyOrganizationInputEnvelope } from './defined-organization-member-create-many-organization-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationMemberWhereUniqueInput } from './defined-organization-member-where-unique.input';

@InputType()
export class DefinedOrganizationMemberUncheckedCreateNestedManyWithoutOrganizationInput {

    @Field(() => [DefinedOrganizationMemberCreateWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationMemberCreateWithoutOrganizationInput)
    create?: Array<DefinedOrganizationMemberCreateWithoutOrganizationInput>;

    @Field(() => [DefinedOrganizationMemberCreateOrConnectWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationMemberCreateOrConnectWithoutOrganizationInput)
    connectOrCreate?: Array<DefinedOrganizationMemberCreateOrConnectWithoutOrganizationInput>;

    @Field(() => DefinedOrganizationMemberCreateManyOrganizationInputEnvelope, {nullable:true})
    @Type(() => DefinedOrganizationMemberCreateManyOrganizationInputEnvelope)
    createMany?: DefinedOrganizationMemberCreateManyOrganizationInputEnvelope;

    @Field(() => [DefinedOrganizationMemberWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationMemberWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<DefinedOrganizationMemberWhereUniqueInput, 'id' | 'organizationId_userId'>>;
}
