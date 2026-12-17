import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleRotationCreateInput } from './csp-schedule-rotation-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneCspScheduleRotationArgs {

    @Field(() => CspScheduleRotationCreateInput, {nullable:false})
    @Type(() => CspScheduleRotationCreateInput)
    data!: CspScheduleRotationCreateInput;
}
