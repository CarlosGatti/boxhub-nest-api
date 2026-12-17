import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspSchedulePostUpdateManyMutationInput } from './csp-schedule-post-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CspSchedulePostWhereInput } from './csp-schedule-post-where.input';

@ArgsType()
export class UpdateManyCspSchedulePostArgs {

    @Field(() => CspSchedulePostUpdateManyMutationInput, {nullable:false})
    @Type(() => CspSchedulePostUpdateManyMutationInput)
    data!: CspSchedulePostUpdateManyMutationInput;

    @Field(() => CspSchedulePostWhereInput, {nullable:true})
    @Type(() => CspSchedulePostWhereInput)
    where?: CspSchedulePostWhereInput;
}
