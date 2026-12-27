import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingPodCreateManyFacilityInput } from './csp-housing-pod-create-many-facility.input';
import { Type } from 'class-transformer';

@InputType()
export class CspHousingPodCreateManyFacilityInputEnvelope {

    @Field(() => [CspHousingPodCreateManyFacilityInput], {nullable:false})
    @Type(() => CspHousingPodCreateManyFacilityInput)
    data!: Array<CspHousingPodCreateManyFacilityInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
