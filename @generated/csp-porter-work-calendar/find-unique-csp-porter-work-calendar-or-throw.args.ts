import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspPorterWorkCalendarWhereUniqueInput } from './csp-porter-work-calendar-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueCspPorterWorkCalendarOrThrowArgs {

    @Field(() => CspPorterWorkCalendarWhereUniqueInput, {nullable:false})
    @Type(() => CspPorterWorkCalendarWhereUniqueInput)
    where!: Prisma.AtLeast<CspPorterWorkCalendarWhereUniqueInput, 'id'>;
}
