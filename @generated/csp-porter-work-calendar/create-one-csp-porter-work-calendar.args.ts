import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspPorterWorkCalendarCreateInput } from './csp-porter-work-calendar-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneCspPorterWorkCalendarArgs {

    @Field(() => CspPorterWorkCalendarCreateInput, {nullable:false})
    @Type(() => CspPorterWorkCalendarCreateInput)
    data!: CspPorterWorkCalendarCreateInput;
}
