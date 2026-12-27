import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDisplayProfileCreateWithoutFacilityInput } from './csp-display-profile-create-without-facility.input';
import { Type } from 'class-transformer';
import { CspDisplayProfileCreateOrConnectWithoutFacilityInput } from './csp-display-profile-create-or-connect-without-facility.input';
import { CspDisplayProfileCreateManyFacilityInputEnvelope } from './csp-display-profile-create-many-facility-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspDisplayProfileWhereUniqueInput } from './csp-display-profile-where-unique.input';

@InputType()
export class CspDisplayProfileUncheckedCreateNestedManyWithoutFacilityInput {

    @Field(() => [CspDisplayProfileCreateWithoutFacilityInput], {nullable:true})
    @Type(() => CspDisplayProfileCreateWithoutFacilityInput)
    create?: Array<CspDisplayProfileCreateWithoutFacilityInput>;

    @Field(() => [CspDisplayProfileCreateOrConnectWithoutFacilityInput], {nullable:true})
    @Type(() => CspDisplayProfileCreateOrConnectWithoutFacilityInput)
    connectOrCreate?: Array<CspDisplayProfileCreateOrConnectWithoutFacilityInput>;

    @Field(() => CspDisplayProfileCreateManyFacilityInputEnvelope, {nullable:true})
    @Type(() => CspDisplayProfileCreateManyFacilityInputEnvelope)
    createMany?: CspDisplayProfileCreateManyFacilityInputEnvelope;

    @Field(() => [CspDisplayProfileWhereUniqueInput], {nullable:true})
    @Type(() => CspDisplayProfileWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspDisplayProfileWhereUniqueInput, 'id' | 'facilityId_code'>>;
}
