import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleRotationWhereInput } from './csp-schedule-rotation-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCspScheduleRotationArgs {

    @Field(() => CspScheduleRotationWhereInput, {nullable:true})
    @Type(() => CspScheduleRotationWhereInput)
    where?: CspScheduleRotationWhereInput;
}
