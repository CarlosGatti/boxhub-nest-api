import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspFacilityMemberCreateInput } from './csp-facility-member-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneCspFacilityMemberArgs {

    @Field(() => CspFacilityMemberCreateInput, {nullable:false})
    @Type(() => CspFacilityMemberCreateInput)
    data!: CspFacilityMemberCreateInput;
}
