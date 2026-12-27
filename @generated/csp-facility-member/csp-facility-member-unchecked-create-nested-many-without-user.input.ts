import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspFacilityMemberCreateWithoutUserInput } from './csp-facility-member-create-without-user.input';
import { Type } from 'class-transformer';
import { CspFacilityMemberCreateOrConnectWithoutUserInput } from './csp-facility-member-create-or-connect-without-user.input';
import { CspFacilityMemberCreateManyUserInputEnvelope } from './csp-facility-member-create-many-user-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspFacilityMemberWhereUniqueInput } from './csp-facility-member-where-unique.input';

@InputType()
export class CspFacilityMemberUncheckedCreateNestedManyWithoutUserInput {

    @Field(() => [CspFacilityMemberCreateWithoutUserInput], {nullable:true})
    @Type(() => CspFacilityMemberCreateWithoutUserInput)
    create?: Array<CspFacilityMemberCreateWithoutUserInput>;

    @Field(() => [CspFacilityMemberCreateOrConnectWithoutUserInput], {nullable:true})
    @Type(() => CspFacilityMemberCreateOrConnectWithoutUserInput)
    connectOrCreate?: Array<CspFacilityMemberCreateOrConnectWithoutUserInput>;

    @Field(() => CspFacilityMemberCreateManyUserInputEnvelope, {nullable:true})
    @Type(() => CspFacilityMemberCreateManyUserInputEnvelope)
    createMany?: CspFacilityMemberCreateManyUserInputEnvelope;

    @Field(() => [CspFacilityMemberWhereUniqueInput], {nullable:true})
    @Type(() => CspFacilityMemberWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspFacilityMemberWhereUniqueInput, 'id' | 'facilityId_userId'>>;
}
