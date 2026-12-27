import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspFacilityMemberCreateManyInput } from './csp-facility-member-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCspFacilityMemberArgs {

    @Field(() => [CspFacilityMemberCreateManyInput], {nullable:false})
    @Type(() => CspFacilityMemberCreateManyInput)
    data!: Array<CspFacilityMemberCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
