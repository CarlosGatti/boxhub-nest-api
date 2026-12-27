import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDisplayProfileCreateManyFacilityInput } from './csp-display-profile-create-many-facility.input';
import { Type } from 'class-transformer';

@InputType()
export class CspDisplayProfileCreateManyFacilityInputEnvelope {

    @Field(() => [CspDisplayProfileCreateManyFacilityInput], {nullable:false})
    @Type(() => CspDisplayProfileCreateManyFacilityInput)
    data!: Array<CspDisplayProfileCreateManyFacilityInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
