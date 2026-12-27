import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspFacilityMemberWhereInput } from './csp-facility-member-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCspFacilityMemberArgs {

    @Field(() => CspFacilityMemberWhereInput, {nullable:true})
    @Type(() => CspFacilityMemberWhereInput)
    where?: CspFacilityMemberWhereInput;
}
