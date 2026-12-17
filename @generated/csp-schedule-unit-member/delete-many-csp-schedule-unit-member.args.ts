import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleUnitMemberWhereInput } from './csp-schedule-unit-member-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCspScheduleUnitMemberArgs {

    @Field(() => CspScheduleUnitMemberWhereInput, {nullable:true})
    @Type(() => CspScheduleUnitMemberWhereInput)
    where?: CspScheduleUnitMemberWhereInput;
}
