import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspScheduleAbsenceCount {

    @Field(() => Int, {nullable:false})
    replacements?: number;
}
