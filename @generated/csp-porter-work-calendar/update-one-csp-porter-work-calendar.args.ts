import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspPorterWorkCalendarUpdateInput } from './csp-porter-work-calendar-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { CspPorterWorkCalendarWhereUniqueInput } from './csp-porter-work-calendar-where-unique.input';

@ArgsType()
export class UpdateOneCspPorterWorkCalendarArgs {

    @Field(() => CspPorterWorkCalendarUpdateInput, {nullable:false})
    @Type(() => CspPorterWorkCalendarUpdateInput)
    data!: CspPorterWorkCalendarUpdateInput;

    @Field(() => CspPorterWorkCalendarWhereUniqueInput, {nullable:false})
    @Type(() => CspPorterWorkCalendarWhereUniqueInput)
    where!: Prisma.AtLeast<CspPorterWorkCalendarWhereUniqueInput, 'id'>;
}
