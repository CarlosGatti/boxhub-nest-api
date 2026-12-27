import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDeescalationRequestCreateManyFacilityInput } from './csp-deescalation-request-create-many-facility.input';
import { Type } from 'class-transformer';

@InputType()
export class CspDeescalationRequestCreateManyFacilityInputEnvelope {

    @Field(() => [CspDeescalationRequestCreateManyFacilityInput], {nullable:false})
    @Type(() => CspDeescalationRequestCreateManyFacilityInput)
    data!: Array<CspDeescalationRequestCreateManyFacilityInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
