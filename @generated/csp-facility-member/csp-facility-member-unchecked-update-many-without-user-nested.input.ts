import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspFacilityMemberCreateWithoutUserInput } from './csp-facility-member-create-without-user.input';
import { Type } from 'class-transformer';
import { CspFacilityMemberCreateOrConnectWithoutUserInput } from './csp-facility-member-create-or-connect-without-user.input';
import { CspFacilityMemberUpsertWithWhereUniqueWithoutUserInput } from './csp-facility-member-upsert-with-where-unique-without-user.input';
import { CspFacilityMemberCreateManyUserInputEnvelope } from './csp-facility-member-create-many-user-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspFacilityMemberWhereUniqueInput } from './csp-facility-member-where-unique.input';
import { CspFacilityMemberUpdateWithWhereUniqueWithoutUserInput } from './csp-facility-member-update-with-where-unique-without-user.input';
import { CspFacilityMemberUpdateManyWithWhereWithoutUserInput } from './csp-facility-member-update-many-with-where-without-user.input';
import { CspFacilityMemberScalarWhereInput } from './csp-facility-member-scalar-where.input';

@InputType()
export class CspFacilityMemberUncheckedUpdateManyWithoutUserNestedInput {

    @Field(() => [CspFacilityMemberCreateWithoutUserInput], {nullable:true})
    @Type(() => CspFacilityMemberCreateWithoutUserInput)
    create?: Array<CspFacilityMemberCreateWithoutUserInput>;

    @Field(() => [CspFacilityMemberCreateOrConnectWithoutUserInput], {nullable:true})
    @Type(() => CspFacilityMemberCreateOrConnectWithoutUserInput)
    connectOrCreate?: Array<CspFacilityMemberCreateOrConnectWithoutUserInput>;

    @Field(() => [CspFacilityMemberUpsertWithWhereUniqueWithoutUserInput], {nullable:true})
    @Type(() => CspFacilityMemberUpsertWithWhereUniqueWithoutUserInput)
    upsert?: Array<CspFacilityMemberUpsertWithWhereUniqueWithoutUserInput>;

    @Field(() => CspFacilityMemberCreateManyUserInputEnvelope, {nullable:true})
    @Type(() => CspFacilityMemberCreateManyUserInputEnvelope)
    createMany?: CspFacilityMemberCreateManyUserInputEnvelope;

    @Field(() => [CspFacilityMemberWhereUniqueInput], {nullable:true})
    @Type(() => CspFacilityMemberWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspFacilityMemberWhereUniqueInput, 'id' | 'facilityId_userId'>>;

    @Field(() => [CspFacilityMemberWhereUniqueInput], {nullable:true})
    @Type(() => CspFacilityMemberWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspFacilityMemberWhereUniqueInput, 'id' | 'facilityId_userId'>>;

    @Field(() => [CspFacilityMemberWhereUniqueInput], {nullable:true})
    @Type(() => CspFacilityMemberWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspFacilityMemberWhereUniqueInput, 'id' | 'facilityId_userId'>>;

    @Field(() => [CspFacilityMemberWhereUniqueInput], {nullable:true})
    @Type(() => CspFacilityMemberWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspFacilityMemberWhereUniqueInput, 'id' | 'facilityId_userId'>>;

    @Field(() => [CspFacilityMemberUpdateWithWhereUniqueWithoutUserInput], {nullable:true})
    @Type(() => CspFacilityMemberUpdateWithWhereUniqueWithoutUserInput)
    update?: Array<CspFacilityMemberUpdateWithWhereUniqueWithoutUserInput>;

    @Field(() => [CspFacilityMemberUpdateManyWithWhereWithoutUserInput], {nullable:true})
    @Type(() => CspFacilityMemberUpdateManyWithWhereWithoutUserInput)
    updateMany?: Array<CspFacilityMemberUpdateManyWithWhereWithoutUserInput>;

    @Field(() => [CspFacilityMemberScalarWhereInput], {nullable:true})
    @Type(() => CspFacilityMemberScalarWhereInput)
    deleteMany?: Array<CspFacilityMemberScalarWhereInput>;
}
