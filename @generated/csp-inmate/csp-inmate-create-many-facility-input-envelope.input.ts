import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspInmateCreateManyFacilityInput } from './csp-inmate-create-many-facility.input';
import { Type } from 'class-transformer';

@InputType()
export class CspInmateCreateManyFacilityInputEnvelope {

    @Field(() => [CspInmateCreateManyFacilityInput], {nullable:false})
    @Type(() => CspInmateCreateManyFacilityInput)
    data!: Array<CspInmateCreateManyFacilityInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
