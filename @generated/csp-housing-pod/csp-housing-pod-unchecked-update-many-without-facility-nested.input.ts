import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingPodCreateWithoutFacilityInput } from './csp-housing-pod-create-without-facility.input';
import { Type } from 'class-transformer';
import { CspHousingPodCreateOrConnectWithoutFacilityInput } from './csp-housing-pod-create-or-connect-without-facility.input';
import { CspHousingPodUpsertWithWhereUniqueWithoutFacilityInput } from './csp-housing-pod-upsert-with-where-unique-without-facility.input';
import { CspHousingPodCreateManyFacilityInputEnvelope } from './csp-housing-pod-create-many-facility-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspHousingPodWhereUniqueInput } from './csp-housing-pod-where-unique.input';
import { CspHousingPodUpdateWithWhereUniqueWithoutFacilityInput } from './csp-housing-pod-update-with-where-unique-without-facility.input';
import { CspHousingPodUpdateManyWithWhereWithoutFacilityInput } from './csp-housing-pod-update-many-with-where-without-facility.input';
import { CspHousingPodScalarWhereInput } from './csp-housing-pod-scalar-where.input';

@InputType()
export class CspHousingPodUncheckedUpdateManyWithoutFacilityNestedInput {

    @Field(() => [CspHousingPodCreateWithoutFacilityInput], {nullable:true})
    @Type(() => CspHousingPodCreateWithoutFacilityInput)
    create?: Array<CspHousingPodCreateWithoutFacilityInput>;

    @Field(() => [CspHousingPodCreateOrConnectWithoutFacilityInput], {nullable:true})
    @Type(() => CspHousingPodCreateOrConnectWithoutFacilityInput)
    connectOrCreate?: Array<CspHousingPodCreateOrConnectWithoutFacilityInput>;

    @Field(() => [CspHousingPodUpsertWithWhereUniqueWithoutFacilityInput], {nullable:true})
    @Type(() => CspHousingPodUpsertWithWhereUniqueWithoutFacilityInput)
    upsert?: Array<CspHousingPodUpsertWithWhereUniqueWithoutFacilityInput>;

    @Field(() => CspHousingPodCreateManyFacilityInputEnvelope, {nullable:true})
    @Type(() => CspHousingPodCreateManyFacilityInputEnvelope)
    createMany?: CspHousingPodCreateManyFacilityInputEnvelope;

    @Field(() => [CspHousingPodWhereUniqueInput], {nullable:true})
    @Type(() => CspHousingPodWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspHousingPodWhereUniqueInput, 'id' | 'facilityId_code'>>;

    @Field(() => [CspHousingPodWhereUniqueInput], {nullable:true})
    @Type(() => CspHousingPodWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspHousingPodWhereUniqueInput, 'id' | 'facilityId_code'>>;

    @Field(() => [CspHousingPodWhereUniqueInput], {nullable:true})
    @Type(() => CspHousingPodWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspHousingPodWhereUniqueInput, 'id' | 'facilityId_code'>>;

    @Field(() => [CspHousingPodWhereUniqueInput], {nullable:true})
    @Type(() => CspHousingPodWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspHousingPodWhereUniqueInput, 'id' | 'facilityId_code'>>;

    @Field(() => [CspHousingPodUpdateWithWhereUniqueWithoutFacilityInput], {nullable:true})
    @Type(() => CspHousingPodUpdateWithWhereUniqueWithoutFacilityInput)
    update?: Array<CspHousingPodUpdateWithWhereUniqueWithoutFacilityInput>;

    @Field(() => [CspHousingPodUpdateManyWithWhereWithoutFacilityInput], {nullable:true})
    @Type(() => CspHousingPodUpdateManyWithWhereWithoutFacilityInput)
    updateMany?: Array<CspHousingPodUpdateManyWithWhereWithoutFacilityInput>;

    @Field(() => [CspHousingPodScalarWhereInput], {nullable:true})
    @Type(() => CspHousingPodScalarWhereInput)
    deleteMany?: Array<CspHousingPodScalarWhereInput>;
}
