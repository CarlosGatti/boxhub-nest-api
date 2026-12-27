import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspPorterWorkCalendarUpdateManyMutationInput } from './csp-porter-work-calendar-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CspPorterWorkCalendarWhereInput } from './csp-porter-work-calendar-where.input';

@ArgsType()
export class UpdateManyCspPorterWorkCalendarArgs {

    @Field(() => CspPorterWorkCalendarUpdateManyMutationInput, {nullable:false})
    @Type(() => CspPorterWorkCalendarUpdateManyMutationInput)
    data!: CspPorterWorkCalendarUpdateManyMutationInput;

    @Field(() => CspPorterWorkCalendarWhereInput, {nullable:true})
    @Type(() => CspPorterWorkCalendarWhereInput)
    where?: CspPorterWorkCalendarWhereInput;
}
