import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspScheduleTeamSumAggregate {

    @Field(() => Int, {nullable:true})
    sortOrder?: number;
}
