import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleUnitMemberUpdateManyMutationInput } from './csp-schedule-unit-member-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitMemberWhereInput } from './csp-schedule-unit-member-where.input';

@ArgsType()
export class UpdateManyCspScheduleUnitMemberArgs {

    @Field(() => CspScheduleUnitMemberUpdateManyMutationInput, {nullable:false})
    @Type(() => CspScheduleUnitMemberUpdateManyMutationInput)
    data!: CspScheduleUnitMemberUpdateManyMutationInput;

    @Field(() => CspScheduleUnitMemberWhereInput, {nullable:true})
    @Type(() => CspScheduleUnitMemberWhereInput)
    where?: CspScheduleUnitMemberWhereInput;
}
