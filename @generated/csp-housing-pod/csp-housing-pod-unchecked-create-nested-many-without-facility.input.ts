import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingPodCreateWithoutFacilityInput } from './csp-housing-pod-create-without-facility.input';
import { Type } from 'class-transformer';
import { CspHousingPodCreateOrConnectWithoutFacilityInput } from './csp-housing-pod-create-or-connect-without-facility.input';
import { CspHousingPodCreateManyFacilityInputEnvelope } from './csp-housing-pod-create-many-facility-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspHousingPodWhereUniqueInput } from './csp-housing-pod-where-unique.input';

@InputType()
export class CspHousingPodUncheckedCreateNestedManyWithoutFacilityInput {

    @Field(() => [CspHousingPodCreateWithoutFacilityInput], {nullable:true})
    @Type(() => CspHousingPodCreateWithoutFacilityInput)
    create?: Array<CspHousingPodCreateWithoutFacilityInput>;

    @Field(() => [CspHousingPodCreateOrConnectWithoutFacilityInput], {nullable:true})
    @Type(() => CspHousingPodCreateOrConnectWithoutFacilityInput)
    connectOrCreate?: Array<CspHousingPodCreateOrConnectWithoutFacilityInput>;

    @Field(() => CspHousingPodCreateManyFacilityInputEnvelope, {nullable:true})
    @Type(() => CspHousingPodCreateManyFacilityInputEnvelope)
    createMany?: CspHousingPodCreateManyFacilityInputEnvelope;

    @Field(() => [CspHousingPodWhereUniqueInput], {nullable:true})
    @Type(() => CspHousingPodWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspHousingPodWhereUniqueInput, 'id' | 'facilityId_code'>>;
}
