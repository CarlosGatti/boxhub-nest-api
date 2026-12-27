import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterPositionCreateManyFacilityInput } from './csp-porter-position-create-many-facility.input';
import { Type } from 'class-transformer';

@InputType()
export class CspPorterPositionCreateManyFacilityInputEnvelope {

    @Field(() => [CspPorterPositionCreateManyFacilityInput], {nullable:false})
    @Type(() => CspPorterPositionCreateManyFacilityInput)
    data!: Array<CspPorterPositionCreateManyFacilityInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
