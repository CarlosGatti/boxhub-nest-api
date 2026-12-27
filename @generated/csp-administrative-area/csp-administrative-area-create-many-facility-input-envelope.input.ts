import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspAdministrativeAreaCreateManyFacilityInput } from './csp-administrative-area-create-many-facility.input';
import { Type } from 'class-transformer';

@InputType()
export class CspAdministrativeAreaCreateManyFacilityInputEnvelope {

    @Field(() => [CspAdministrativeAreaCreateManyFacilityInput], {nullable:false})
    @Type(() => CspAdministrativeAreaCreateManyFacilityInput)
    data!: Array<CspAdministrativeAreaCreateManyFacilityInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
