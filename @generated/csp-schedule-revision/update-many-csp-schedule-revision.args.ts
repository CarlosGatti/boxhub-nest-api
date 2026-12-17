import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleRevisionUpdateManyMutationInput } from './csp-schedule-revision-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionWhereInput } from './csp-schedule-revision-where.input';

@ArgsType()
export class UpdateManyCspScheduleRevisionArgs {

    @Field(() => CspScheduleRevisionUpdateManyMutationInput, {nullable:false})
    @Type(() => CspScheduleRevisionUpdateManyMutationInput)
    data!: CspScheduleRevisionUpdateManyMutationInput;

    @Field(() => CspScheduleRevisionWhereInput, {nullable:true})
    @Type(() => CspScheduleRevisionWhereInput)
    where?: CspScheduleRevisionWhereInput;
}
