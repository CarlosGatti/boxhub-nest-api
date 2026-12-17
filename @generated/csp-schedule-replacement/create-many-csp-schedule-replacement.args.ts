import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleReplacementCreateManyInput } from './csp-schedule-replacement-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCspScheduleReplacementArgs {

    @Field(() => [CspScheduleReplacementCreateManyInput], {nullable:false})
    @Type(() => CspScheduleReplacementCreateManyInput)
    data!: Array<CspScheduleReplacementCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
