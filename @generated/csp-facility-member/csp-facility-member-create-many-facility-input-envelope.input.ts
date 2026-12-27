import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspFacilityMemberCreateManyFacilityInput } from './csp-facility-member-create-many-facility.input';
import { Type } from 'class-transformer';

@InputType()
export class CspFacilityMemberCreateManyFacilityInputEnvelope {

    @Field(() => [CspFacilityMemberCreateManyFacilityInput], {nullable:false})
    @Type(() => CspFacilityMemberCreateManyFacilityInput)
    data!: Array<CspFacilityMemberCreateManyFacilityInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
