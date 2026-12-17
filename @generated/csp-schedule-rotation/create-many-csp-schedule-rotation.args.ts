import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleRotationCreateManyInput } from './csp-schedule-rotation-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCspScheduleRotationArgs {

    @Field(() => [CspScheduleRotationCreateManyInput], {nullable:false})
    @Type(() => CspScheduleRotationCreateManyInput)
    data!: Array<CspScheduleRotationCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
