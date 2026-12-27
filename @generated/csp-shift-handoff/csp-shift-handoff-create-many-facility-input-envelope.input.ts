import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspShiftHandoffCreateManyFacilityInput } from './csp-shift-handoff-create-many-facility.input';
import { Type } from 'class-transformer';

@InputType()
export class CspShiftHandoffCreateManyFacilityInputEnvelope {

    @Field(() => [CspShiftHandoffCreateManyFacilityInput], {nullable:false})
    @Type(() => CspShiftHandoffCreateManyFacilityInput)
    data!: Array<CspShiftHandoffCreateManyFacilityInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
