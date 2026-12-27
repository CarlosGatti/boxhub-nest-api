import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspFacilityMemberCreateWithoutFacilityInput } from './csp-facility-member-create-without-facility.input';
import { Type } from 'class-transformer';
import { CspFacilityMemberCreateOrConnectWithoutFacilityInput } from './csp-facility-member-create-or-connect-without-facility.input';
import { CspFacilityMemberCreateManyFacilityInputEnvelope } from './csp-facility-member-create-many-facility-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspFacilityMemberWhereUniqueInput } from './csp-facility-member-where-unique.input';

@InputType()
export class CspFacilityMemberUncheckedCreateNestedManyWithoutFacilityInput {

    @Field(() => [CspFacilityMemberCreateWithoutFacilityInput], {nullable:true})
    @Type(() => CspFacilityMemberCreateWithoutFacilityInput)
    create?: Array<CspFacilityMemberCreateWithoutFacilityInput>;

    @Field(() => [CspFacilityMemberCreateOrConnectWithoutFacilityInput], {nullable:true})
    @Type(() => CspFacilityMemberCreateOrConnectWithoutFacilityInput)
    connectOrCreate?: Array<CspFacilityMemberCreateOrConnectWithoutFacilityInput>;

    @Field(() => CspFacilityMemberCreateManyFacilityInputEnvelope, {nullable:true})
    @Type(() => CspFacilityMemberCreateManyFacilityInputEnvelope)
    createMany?: CspFacilityMemberCreateManyFacilityInputEnvelope;

    @Field(() => [CspFacilityMemberWhereUniqueInput], {nullable:true})
    @Type(() => CspFacilityMemberWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspFacilityMemberWhereUniqueInput, 'id' | 'facilityId_userId'>>;
}
