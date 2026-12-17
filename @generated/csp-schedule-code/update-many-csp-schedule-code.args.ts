import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleCodeUpdateManyMutationInput } from './csp-schedule-code-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CspScheduleCodeWhereInput } from './csp-schedule-code-where.input';

@ArgsType()
export class UpdateManyCspScheduleCodeArgs {

    @Field(() => CspScheduleCodeUpdateManyMutationInput, {nullable:false})
    @Type(() => CspScheduleCodeUpdateManyMutationInput)
    data!: CspScheduleCodeUpdateManyMutationInput;

    @Field(() => CspScheduleCodeWhereInput, {nullable:true})
    @Type(() => CspScheduleCodeWhereInput)
    where?: CspScheduleCodeWhereInput;
}
