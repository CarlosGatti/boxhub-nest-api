import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspFacilityMemberCreateWithoutFacilityInput } from './csp-facility-member-create-without-facility.input';
import { Type } from 'class-transformer';
import { CspFacilityMemberCreateOrConnectWithoutFacilityInput } from './csp-facility-member-create-or-connect-without-facility.input';
import { CspFacilityMemberUpsertWithWhereUniqueWithoutFacilityInput } from './csp-facility-member-upsert-with-where-unique-without-facility.input';
import { CspFacilityMemberCreateManyFacilityInputEnvelope } from './csp-facility-member-create-many-facility-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspFacilityMemberWhereUniqueInput } from './csp-facility-member-where-unique.input';
import { CspFacilityMemberUpdateWithWhereUniqueWithoutFacilityInput } from './csp-facility-member-update-with-where-unique-without-facility.input';
import { CspFacilityMemberUpdateManyWithWhereWithoutFacilityInput } from './csp-facility-member-update-many-with-where-without-facility.input';
import { CspFacilityMemberScalarWhereInput } from './csp-facility-member-scalar-where.input';

@InputType()
export class CspFacilityMemberUncheckedUpdateManyWithoutFacilityNestedInput {

    @Field(() => [CspFacilityMemberCreateWithoutFacilityInput], {nullable:true})
    @Type(() => CspFacilityMemberCreateWithoutFacilityInput)
    create?: Array<CspFacilityMemberCreateWithoutFacilityInput>;

    @Field(() => [CspFacilityMemberCreateOrConnectWithoutFacilityInput], {nullable:true})
    @Type(() => CspFacilityMemberCreateOrConnectWithoutFacilityInput)
    connectOrCreate?: Array<CspFacilityMemberCreateOrConnectWithoutFacilityInput>;

    @Field(() => [CspFacilityMemberUpsertWithWhereUniqueWithoutFacilityInput], {nullable:true})
    @Type(() => CspFacilityMemberUpsertWithWhereUniqueWithoutFacilityInput)
    upsert?: Array<CspFacilityMemberUpsertWithWhereUniqueWithoutFacilityInput>;

    @Field(() => CspFacilityMemberCreateManyFacilityInputEnvelope, {nullable:true})
    @Type(() => CspFacilityMemberCreateManyFacilityInputEnvelope)
    createMany?: CspFacilityMemberCreateManyFacilityInputEnvelope;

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

    @Field(() => [CspFacilityMemberUpdateWithWhereUniqueWithoutFacilityInput], {nullable:true})
    @Type(() => CspFacilityMemberUpdateWithWhereUniqueWithoutFacilityInput)
    update?: Array<CspFacilityMemberUpdateWithWhereUniqueWithoutFacilityInput>;

    @Field(() => [CspFacilityMemberUpdateManyWithWhereWithoutFacilityInput], {nullable:true})
    @Type(() => CspFacilityMemberUpdateManyWithWhereWithoutFacilityInput)
    updateMany?: Array<CspFacilityMemberUpdateManyWithWhereWithoutFacilityInput>;

    @Field(() => [CspFacilityMemberScalarWhereInput], {nullable:true})
    @Type(() => CspFacilityMemberScalarWhereInput)
    deleteMany?: Array<CspFacilityMemberScalarWhereInput>;
}
