import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleRotationUpdateManyMutationInput } from './csp-schedule-rotation-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CspScheduleRotationWhereInput } from './csp-schedule-rotation-where.input';

@ArgsType()
export class UpdateManyCspScheduleRotationArgs {

    @Field(() => CspScheduleRotationUpdateManyMutationInput, {nullable:false})
    @Type(() => CspScheduleRotationUpdateManyMutationInput)
    data!: CspScheduleRotationUpdateManyMutationInput;

    @Field(() => CspScheduleRotationWhereInput, {nullable:true})
    @Type(() => CspScheduleRotationWhereInput)
    where?: CspScheduleRotationWhereInput;
}
