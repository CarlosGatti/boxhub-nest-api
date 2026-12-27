import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspHousingPodWhereUniqueInput } from './csp-housing-pod-where-unique.input';
import { Type } from 'class-transformer';
import { CspHousingPodUpdateWithoutFacilityInput } from './csp-housing-pod-update-without-facility.input';
import { CspHousingPodCreateWithoutFacilityInput } from './csp-housing-pod-create-without-facility.input';

@InputType()
export class CspHousingPodUpsertWithWhereUniqueWithoutFacilityInput {

    @Field(() => CspHousingPodWhereUniqueInput, {nullable:false})
    @Type(() => CspHousingPodWhereUniqueInput)
    where!: Prisma.AtLeast<CspHousingPodWhereUniqueInput, 'id' | 'facilityId_code'>;

    @Field(() => CspHousingPodUpdateWithoutFacilityInput, {nullable:false})
    @Type(() => CspHousingPodUpdateWithoutFacilityInput)
    update!: CspHousingPodUpdateWithoutFacilityInput;

    @Field(() => CspHousingPodCreateWithoutFacilityInput, {nullable:false})
    @Type(() => CspHousingPodCreateWithoutFacilityInput)
    create!: CspHousingPodCreateWithoutFacilityInput;
}
