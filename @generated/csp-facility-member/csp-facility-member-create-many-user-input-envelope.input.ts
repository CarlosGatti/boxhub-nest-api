import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspFacilityMemberCreateManyUserInput } from './csp-facility-member-create-many-user.input';
import { Type } from 'class-transformer';

@InputType()
export class CspFacilityMemberCreateManyUserInputEnvelope {

    @Field(() => [CspFacilityMemberCreateManyUserInput], {nullable:false})
    @Type(() => CspFacilityMemberCreateManyUserInput)
    data!: Array<CspFacilityMemberCreateManyUserInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
